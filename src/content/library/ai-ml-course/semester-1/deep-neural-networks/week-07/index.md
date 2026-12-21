---
title: "Week 7"
description: "One full training step of a 2-3-2 network by hand, from the forward pass and the loss through backpropagation to the update, how gradients shrink with depth and the derivatives to know, then the start of convolutional networks: images as numbers, convolution by hand, and how a CNN is built."
---

These notes build on weeks 4 to 6 of this subject: the losses, softmax, and backpropagation by three rules. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's seventh lecture, taught on 13 December. Its first half finishes deep feedforward networks; its second half starts convolutional networks, which continue in week 8.

By the end of the week you should be able to:

- run the forward pass of a network with a ReLU hidden layer and sigmoid outputs, and compute its binary cross-entropy loss
- say what a ReLU neuron switched off for one input passes forward and gets back, and how that differs from a dead neuron
- run the backward pass by hand: the output error, the gradients, the hidden error through the transposed weights, and one update
- follow how the error shrinks from layer to layer, and say what the weights and the activation's slope each contribute
- write the derivatives of the common activations and losses, and the output error for each usual pairing
- say what an image is to a network, and why a fully connected layer fails on images
- compute a feature map by hand, its size for a given stride, and the parameter count of a convolutional layer
- describe how a CNN is built: stacked convolutions, receptive fields, pooling, flattening and the fully connected end

**Next:** week 8 finishes CNNs: stride and padding, the receptive field, dilation, parameter counts, learning a kernel, 1 x 1 convolutions, the well-known networks and transfer learning.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared. The first half works the numerical deck shared in week 6. The CNN deck came with week 8. Pages 04 to 06 were checked against its first 37 slides on 20 December and brought in line: no number changed; the layer table follows the deck, the kernel size is written $k$ as in week 8, and the deck's points on invariance against equivariance, the three key principles, hand-made features and the full layer shapes were added.

Where the pages differ from what was said in class, on purpose:

- [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/): the matrices are the deck's; the transcript has two rows of the first weight matrix swapped. The network has one hidden layer of three neurons, not three hidden layers. A ReLU neuron that outputs 0 for this input is called switched off; "dead" is kept for a neuron off for every input, as in week 6 (the deck and the class called this one dead).
- [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/): the first rule as "(predicted minus actual) times the slope" is the squared-error form and does not apply with binary cross-entropy here. ReLU turns a negative sum into 0 (class said it keeps it), and its slope does not depend on the task. One gradient is −0.021 where the deck rounds to −0.022; the new weight is the same. The cost of the backward pass follows week 6 (a speed-up of about P/2, with P the number of parameters, as the class notes give it).
- [How gradients shrink with depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/): the four layers in the gradient-flow example are the ones with weights; the input has no error. Three steps leave the error at 0.8 percent of the original (class said reduced by 0.8 percent). Small values are corrected: tanh′(2) = 0.071, a softmax value of 0.095, a loss of 1.449, and σ′(−0.3) = 0.244 (the map had 0.245).
- [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/): a grayscale image has one channel, and pixel values run from 0 to 255. A detector gives a softmax for each box. A convolution's window slides one step at a time; it does not cut the image into fixed tiles.
- [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/): the saving in weights comes from local connectivity and parameter sharing, not from the kernel squeezing the image. A layer has 64 filters so that each can learn its own pattern over the whole image, not for speed. A face lock does face recognition, which compares measurements with stored ones. The distributional hypothesis is given in its standard form. "Film" and "movie" replace the class's less apt word pair. The document-word table is made up for the picture.
- [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/): a classifier does not scale its output back up to the input's size. The two opposite statements on filter sizes are replaced by one account: small filters early, with the receptive field growing with depth. Pooling has no weights but does compute a maximum or a mean. A CNN is loosely inspired by the visual cortex, not a copy of it. Temporal relations belong to sequences, not images. The 32 by 32 colour network is of LeNet's shape; LeNet itself reads grayscale images.

Added beyond the class, to confirm you want them:

- when a ReLU neuron comes on, two sigmoid outputs against a softmax, and a demo that moves the inputs (page 01)
- rule 1 with binary cross-entropy, the bias as a column with input 1, the forward check after the update, and how far back each gradient needs (page 02)
- the spectral norm as the size of a weight matrix, tanh and ReLU compared with the sigmoid, the exploding gradient, and a demo of error size over depth and weight norm (page 03)
- the memory cost of a fully connected layer, flattening as array indexing, a thought experiment with shuffled pixels, and a demo of parameter counts as the image grows (page 04)
- the output-size formulas, why deep learning does not flip the kernel, Haar-like features, convolution on sentences, and a demo that slides a kernel (page 05)
- the receptive field rule, two 3 by 3 layers against one 5 by 5, why pooling gives invariance, and a demo that computes shapes and parameter counts (page 06)
- from the deck, added on 20 December: face detection, captioning and hand-made features against learned ones (page 04); invariance against equivariance, the three key principles, scale invariance and the full shapes of a LeNet-shaped network (page 06)

Things a writer or checker was unsure of:

- Most pages run over the 2,500 words aimed for; page 02 is the longest worked page.
- The demos have been checked in a browser at phone width but not yet on a phone by touch.

## Course notes

- Many practice questions were shared; more numericals will be covered over the next days. Read the backpropagation rule book PDF.
- Problems as big as the 2-3-2 network are not likely in the exam; a smaller one or part of one is. See [Deep Neural Networks: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/).
- The mid-semester exam is closed book and the comprehensive exam is open book; the four derivatives of the losses on page 03 are worth knowing by heart. All instructors set the papers together.
- CNNs will get the time they need, with an extra one-hour class if required.
- The lecturer asked about the class's prior deep learning experience, and asked students to speak up: the topic matters beyond the exam. Attendance was low.
- The class ran 20 minutes over; CNNs continue next lecture.
