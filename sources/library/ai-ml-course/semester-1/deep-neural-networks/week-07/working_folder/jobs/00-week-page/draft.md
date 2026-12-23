---
title: "Week 7"
description: "A full training step by hand, the derivatives to remember, and the first look at convolutional networks."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This week has two halves. The first finishes fully connected networks: you work one complete training step of a small network by hand, from forward pass through loss and backward pass to a weight update, then study how the error shrinks on its way back through many layers, and collect the derivatives worth knowing by heart. The second half starts convolutional networks: what an image is to a network, why a fully connected layer fails on it, convolution by hand, and how a whole CNN is put together. The two halves belong together, because the fully connected network is the end part of a CNN, and a kernel's weights are learned by the same backpropagation.

[Week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/) gave you what a hidden layer adds, backpropagation by three rules, the choice of activation, and depth and width. This week assumes the losses from weeks 4 and 5 (binary cross-entropy, softmax with categorical cross-entropy) and the three rules from week 6; each post gives a short reminder and a link. Read the pages in order. [Week 8](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/) finishes CNNs: stride and padding, the receptive field in general, parameter counts for whole networks, how kernels are learned, 1 by 1 convolutions, the well-known networks, and transfer learning.

## By the end of this week

- Run the forward pass of a network with a ReLU hidden layer and sigmoid outputs, and compute its binary cross-entropy.
- Give the shape of every weight matrix, and say which weight sits in row k, column j.
- Say what a ReLU neuron that is switched off for one input passes forward and gets back, and how that differs from a dead one.
- Run the backward pass by hand: output error, output gradients, hidden error, hidden gradients, one update.
- Find the gradient of one chosen weight or bias without working out all the others.
- Write the same step in NumPy for a batch, and check its gradients by nudging.
- Follow the size of the error from layer to layer, and say what the weights and the activation's slope each contribute.
- Write from memory the derivatives of sigmoid, tanh, ReLU and the four common losses, and the output error for each usual pairing.
- Say what an image is to a network, and give two reasons a fully connected layer fails on it.
- Compute a feature map by hand, its size, and the parameter count of a convolution layer.
- Say where a convolution's saving in weights comes from.
- Describe a CNN from input to class scores: convolution, activation, pooling, flattening, fully connected layers.
- Tell equivariance from invariance.

## If your class notes say something else

- 2-3-2 means one hidden layer of three neurons, not three hidden layers. [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/)
- A ReLU neuron that gives 0 for this input is switched off, not dead. Dead means off for every input. [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/)
- With sigmoid and binary cross-entropy, "(predicted minus actual) times the slope of the output" is not how the output error works. The slope cancels and the output error is $a - y$ alone. [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)
- The slides report the loss as the mean over the two outputs (0.560), but their gradients belong to the sum. Gradients of the mean would all be half as large. [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)
- ReLU turns a negative sum into 0. It does not keep it. Its slope depends only on the sign of z, not on the task. [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)
- One gradient is $-0.021$. The slides print $-0.022$, from a rounded number. The new weight is the same. [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)
- Three steps back leave the error at 0.8 percent of its size, not reduced by 0.8 percent. [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)
- The four layers in that example are the ones with weights. The input has no error and is not one of the four. [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)
- $\tanh'(2) = 0.071$, the third softmax value is 0.095, and the loss is 1.449. The slides print 0.070, 0.096 and 1.447. [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)
- A convolution's window is a few pixels wide and moves one step at a time, with overlap. It does not cut a 224 by 224 image into 32 by 32 patches. [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)
- The grid of pixel values is the image. A feature map is a kernel's output, not the image itself. [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)
- The saving in weights comes from local connectivity and parameter sharing, not from the kernel making the image smaller. [Convolution by hand: a kernel, its feature map, and why it needs so few weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)
- A layer has 64 filters so that each can learn its own pattern over the whole image. Speed is not the reason. [Convolution by hand: a kernel, its feature map, and why it needs so few weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)
- Pixels are counted from 1 in [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). Code, and the first post of week 8, count from 0.
- A network that classifies images gives one score per class. It does not scale its result back up to the image's size. [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)
- Pooling has no weights, but it does compute: a maximum or a mean. [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)
- Small filters throughout, and the receptive field grows with depth. [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)
- Equivariance means the input moves and the output moves with it. A slide's sentence on equivariance describes invariance; the formula on the same slide is right. [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)

## For the exam

This is session 7 of 8 in the mid-semester syllabus. The exam is closed book. Seven past mid-sem papers and seven end-sem papers were looked at.

**Forward pass by hand** (3 of 7 papers). Write every $z$, every activation, the output and the loss: each earns marks. The December 2025 paper gave 6 of 100 for two ReLU neurons, a sigmoid output and the loss. That paper did not say how its weight matrix was laid out, and the two readings give different answers: say which one you use. In the posts, one row holds the weights into one neuron.

**Backpropagation** (4 of 7 papers). By hand, only for a few chosen weights: 1.5 and 2 of 30. When a neuron feeds two outputs, add both paths. Every gradient of a full network by hand has not been asked in a mid-sem. A problem as large as the whole 2-3-2 step is not likely. A smaller one is: one or two neurons, or only one of the four parameter groups ($W_1$, $b_1$, $W_2$, $b_2$). Also possible: explain the three rules in words with an example, why the gradient is needed, why the chain rule is needed.

**The same step in NumPy** (both newest papers). Once with a blank to fill (5 of 100), once with three planted errors (6 of 100). Code to know, for one row per example: `np.maximum(0, Z1)`, `A2 - Y`, `np.dot(A1.T, dZ2) / N`, `np.dot(dZ2, W2.T) * (Z1 > 0)`, and a minus in every update. The errors to look for: `A2 + Y`, a plus in the update, `Z1 >= 0`. In this layout the code's matrices are the transposes of the hand-worked ones. Worked in [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/#the-same-step-in-numpy).

**Activations** (4 of 7 papers). Why ReLU inside and sigmoid or softmax at the output. Why ReLU trains faster than tanh in a deep network (2 of 30): slopes below 1 multiply and the error fades; ReLU's slope is 1 for every positive $z$.

**Deriving the output error** for binary or categorical cross-entropy (2 of 7, both older papers, 5 of 30 each). Write the loss, its slope at the output, the activation's slope, the product, then the short result: prediction minus target.

**Know by heart:** the derivatives of the losses. There is no time to derive them in the exam.

**CNNs** are in this exam's syllabus. None of the seven mid-sem papers asked about them, but all seven end-sem papers did, so prepare them. Forms seen in end-sem papers that this week covers: convolve a 3 by 3 matrix with a 2 by 2 filter; max against average pooling; output size after each layer, the flattened length, and the first fully connected layer; parameters of a convolution layer ($(\text{k} \times \text{k} \times \text{channels} + 1) \times \text{filters}$); why a CNN suits images. Week 8 adds stride and padding to the size formula. Mistakes that cost marks: leaving out the input channels, not rounding the output size down, giving pooling parameters.

**Practise:** one forward and backward pass with one or two hidden neurons; the gradient of a single first-layer weight; the NumPy step from memory; the table of output errors; a 3 by 3 image with a 2 by 2 kernel; shapes and parameters of the small CNN in [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#shapes-through-a-small-cnn). Then work through [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/) (block 5 for the deep network, block 7 for CNNs) and question 5 of the [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/).
