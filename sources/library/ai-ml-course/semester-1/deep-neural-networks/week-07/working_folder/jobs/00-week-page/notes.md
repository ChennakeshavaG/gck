D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)
R = /library/ai-ml-course/semester-1/mid-sem-revision (write links in full)

## Around the week
- Week before: D/week-06/ : what a hidden layer adds, backpropagation by three rules, the choice of activation, depth and width.
- This week has two halves.
- First half finishes fully connected networks: one whole training step of a small network by hand (2 inputs, 3 ReLU neurons, 2 sigmoid outputs, binary cross-entropy): forward pass, loss, backward pass, one update. Then how the error shrinks on its way back through many layers, and the derivatives worth knowing by heart.
- Second half starts convolutional networks (CNNs): what an image is to a network, why a fully connected layer suits it badly, convolution by hand, and how a whole CNN is put together.
- Why the two belong together: the fully connected network is the end part of a CNN, and a kernel's weights are learned by the same backpropagation.
- Week after: D/week-08/ : finishes CNNs: stride and padding, the receptive field in general, parameter counts for whole networks, how kernels are learned, 1 by 1 convolutions, the well-known networks, transfer learning.
- Assumes the losses of weeks 4 and 5 (binary cross-entropy, softmax with categorical cross-entropy) and the three rules of week 6. Each gets a short reminder and a link.
- Read the pages in order.

## What the reader can do
- run the forward pass of a network with a ReLU hidden layer and sigmoid outputs, and compute its binary cross-entropy
- give the shape of every weight matrix, and say which weight sits in row k, column j
- say what a ReLU neuron that is switched off for one input passes forward and gets back, and how that differs from a dead one
- run the backward pass by hand: output error, output gradients, hidden error, hidden gradients, one update
- find the gradient of one chosen weight or bias without working out all the others
- write the same step in NumPy for a batch, and check its gradients by nudging
- follow the size of the error from layer to layer, and say what the weights and the activation's slope each contribute
- write from memory the derivatives of sigmoid, tanh, ReLU and the four common losses, and the output error for each usual pairing
- say what an image is to a network, and give two reasons a fully connected layer fails on it
- compute a feature map by hand, its size, and the parameter count of a convolution layer
- say where a convolution's saving in weights comes from
- describe a CNN from input to class scores: convolution, activation, pooling, flattening, fully connected layers
- tell equivariance from invariance

## Class notes differ
Post "A 2-3-2 network by hand: the forward pass and the loss": D/week-07/01-a-2-3-2-network-forward-pass-and-loss/
- 2-3-2 means one hidden layer of three neurons. Class once said three hidden layers.
- A ReLU neuron that gives 0 for this input is switched off. Class and the slides call it dead. The posts keep "dead" for a neuron that is off for every input.
Post "Backpropagation by hand: errors, gradients and one update": D/week-07/02-backpropagation-through-the-2-3-2-network/
- "(predicted minus actual) times the slope of the output" is rule 1 for squared error. With sigmoid and binary cross-entropy the slope cancels and the output error is a - y alone.
- The slides report the loss as the mean over the two outputs, 0.560, but their gradients belong to the sum. Gradients of the mean would all be half as large.
- ReLU turns a negative sum into 0. Class said it keeps it. Its slope depends only on the sign of z, not on the task.
- One gradient is -0.021. The slides print -0.022, from a rounded number. The new weight is the same.
Post "How gradients shrink with depth, and the derivatives to remember": D/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- Three steps back leave the error at 0.8 percent of its size. Class said reduced by 0.8 percent.
- The four layers of that example are the ones with weights. The input has no error. Class counted the input as one of the four.
- tanh'(2) = 0.071, the third softmax value is 0.095, and the loss is 1.449. The slides print 0.070, 0.096 and 1.447.
Post "Images as numbers, and why a fully connected network fails on them": D/week-07/04-why-images-need-a-different-network/
- A convolution's window is a few pixels wide and moves one step at a time, with overlap. Class spoke of cutting a 224 by 224 image into 32 by 32 patches.
- The grid of pixel values is the image. Class called it a feature map; here that name is kept for a kernel's output.
Post "Convolution by hand: a kernel, its feature map, and why it needs so few weights": D/week-07/05-convolution-by-hand/
- The saving in weights comes from local connectivity and parameter sharing. Class said it comes from the kernel making the image smaller.
- A layer has 64 filters so that each can learn its own pattern over the whole image. Class gave speed as the reason.
- This post counts pixels from 1. Code, and the first post of week 8, count from 0.
Post "How a CNN is built: layers of features, pooling, and the fully connected end": D/week-07/06-how-a-cnn-is-built/
- A network that classifies images does not scale its result back up to the image's size. It gives one score per class. Class said it scales back up.
- Pooling has no weights, but it does compute: a maximum or a mean.
- Class said two opposite things about filter sizes. The usual design: small filters throughout, and the receptive field grows with depth.
- Equivariance: the input moves and the output moves with it. A slide's sentence on equivariance describes invariance; the formula on the same slide is right.

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is session 7. Seven past mid-sem papers looked at, and seven end-sem papers.
- Said in class: a problem as large as the whole 2-3-2 step is not likely. A smaller one is: one or two neurons, or only one of the four parameter groups (W1, b1, W2, b2). Also possible: explain the three rules in words with an example; why the gradient is needed; why the chain rule is needed.
- Forward pass by hand: 3 of 7. Write every z, every activation, the output and the loss: each earns marks. The December 2025 paper gave 6 of 100 for two ReLU neurons, a sigmoid output and the loss. It did not say how its weight matrix was laid out, and the two readings give different answers: say which one you use. In the posts one row holds the weights into one neuron.
- Backpropagation: 4 of 7. By hand only for a few chosen weights, 1.5 and 2 of 30. When a neuron feeds two outputs, add both paths. Every gradient of a network by hand has not been asked in a mid-sem.
- The same step in NumPy: both newest papers, once with five blanks to fill (5 of 100), once with three planted errors (6 of 100). Code to know, for one row per example: np.maximum(0, Z1), A2 - Y, np.dot(A1.T, dZ2) / N, np.dot(dZ2, W2.T) * (Z1 > 0), and a minus in every update. The errors to look for: A2 + Y, a plus in the update, Z1 >= 0. In this layout the code's matrices are the transposes of the hand-worked ones. Worked in D/week-07/02-backpropagation-through-the-2-3-2-network/#the-same-step-in-numpy
- Activations: 4 of 7. Why ReLU inside and sigmoid or softmax at the output. Why ReLU trains faster than tanh in a deep network (2 of 30): slopes below 1 multiply and the error fades; ReLU's slope is 1 for every positive z.
- Deriving the output error for binary or categorical cross-entropy: 2 of 7, both older papers, 5 of 30 each. Write the loss, its slope at the output, the activation's slope, the product, then the short result: prediction minus target.
- Know by heart, said in class: the derivatives of the losses. There is no time to derive them.
- CNNs: in this exam's syllabus. None of the seven mid-sem papers asked about them. All seven end-sem papers did, so prepare them. Forms seen there that this week covers:
  - convolve a 3 by 3 matrix with a 2 by 2 filter
  - max against average pooling
  - output size after each layer, the flattened length, and the first fully connected layer
  - parameters of a convolution layer: (k times k times input channels, plus 1) times the number of filters
  - why a CNN suits images
  Week 8 adds stride and padding to the size formula.
- CNN mistakes that cost marks: leaving out the input channels, not rounding the output size down, giving pooling parameters.
- Practise: one forward and backward pass with one or two hidden neurons; the gradient of a single first-layer weight; the NumPy step from memory; the table of output errors; a 3 by 3 image with a 2 by 2 kernel; shapes and parameters of the small CNN in D/week-07/06-how-a-cnn-is-built/#shapes-through-a-small-cnn
- Then: R/02-deep-neural-networks/ is "Deep Neural Networks: mid-sem revision", with worked questions topic by topic (block 5 for the deep network, block 7 for CNNs). R/06-deep-neural-networks-practice-paper/ is a full practice paper; its question 5 is on a deep network.
