## Part 1 of 7 (00:00:06 to 00:22:15)

This part opens the new topic, deep feedforward neural networks. The instructor points the class to the week's materials, recaps what the course has covered so far, and introduces the multi-layer perceptron: hidden layers, why "deep" means more hidden layers, how each hidden layer is a function of the layer before it, and why stacking layers stays linear without an activation function. The instructor then explains the idea of a representational space, using the XOR problem, and answers a run of student questions on what a representational space is, how it differs from the feature transformations of polynomial regression and Gaussian transformation, and why a neural network is linear regression plus an activation. For most of this part the instructor seems to be writing by hand rather than showing a slide; the matching deck material is M pages 4 to 8 (linear models, XOR, the MLP and how it solves XOR) and M page 10 (non-linearity). The microphone and screen check at the start is left out.

### Course notes

- [00:00:33] The week's materials are in the shared folder on Teams: class notes on deep feedforward networks, the module 5 deck, a file of numericals, and a document on neural modelling [heard: "neural modeling called Talkics"; unclear: probably the `neural-modelling.docx` file]. These are the documents for lecture 6, already uploaded. After today's class the instructor may share more numericals.

### What the course has covered so far

[00:01:34] Today starts a new topic, the deep feedforward neural network. So far the course has covered the basics: what a neural network is and why it is important; the perceptron and perceptron training; the XOR problem [heard: "Zod problem"], that is, what non-linearity is and why a single perceptron cannot solve the problem; and a code demo of how perceptron learning works for regression and for classification.

[00:02:39] The two fundamental modules looked at regression and classification. These are covered in depth in the machine learning course, but this course gave enough basics to understand what regression and classification are, the loss function for regression, the loss function for classification, and the activation functions used for regression, for logistic regression (binary classification) and for multi-class classification. Today the class starts on the MLP, the multi-layer perceptron.

### The multi-layer perceptron and hidden layers (compare M page 7)

[00:03:43] The basics already covered what a multi-layer perceptron is. In a simple network there are inputs, say two inputs x1 and x2 (or one), which are summed together into another node, and that gives the output. The output is W transpose x [heard: "WY transpose X"], a sum over the inputs with i running from 1 to 2 [unclear: "I equal to want to"; most likely the summation index].

[00:04:43] In that case x1 can be the bias input, whose weight is fixed at 1 [unclear: the captions say the bias "weights is completely one"], and each other input goes to the single neuron with its own weight, say 0.2. What the class did not cover in detail is what happens when there are hidden layers in between, where one node is connected to all the nodes of the next layer. The class knows this structure but has not looked at how such a network is trained. A network with hidden layers is called a multi-layer perceptron: hidden layers are introduced between input and output [heard: "He did it" for "hidden layer"].

### Why a deep network is called deep

[00:05:44] Unlike the perceptron, which has no hidden layer, the multi-layer perceptron introduces hidden layers. A deep neural network is called deep because of the number of hidden layers between the input layer and the output layer. The more hidden layers there are between input and output, the deeper the network. So the depth of a neural network is set by the number of hidden layers between the input and the output layer. With only one hidden layer, the network is normally not called a deep neural network; when the number of hidden layers increases, it is called a deep neural network.

### Each layer is a function of the one before

[00:06:45] There must always be a connection between the input and the output, and the hidden layers make that connection pass through functions of the hidden layers. The hidden layer h1, connected directly to the input x, is a function of x: h1 = f(x). The hidden layer h2, connected to h1, is a function of h1: h2 = f(h1).

[00:07:46] In the same way, y hat, the predicted value of y, connected directly to h2, is a function of h2: y hat = f(h2). Replacing each term in turn, y hat becomes a function of a function of a function of x, something like y hat = f(f(f(x))) [unclear: the captions here read "function function of H1. REDDY"; the nesting is clear from context]. So indirectly y becomes a function of x itself.

### Stacking layers stays linear without an activation function (compare M page 10)

[00:08:28] As the instructor explained in an earlier lecture, this is still linear: stacking hidden layers one after another does not by itself let the network handle non-linear decision boundaries. That is why an activation function is needed. The activation function maps the input space into some representational space, of higher dimension, where the hope is that the data points become linearly separable.

### XOR and the representational space (compare M pages 5, 6 and 8)

[00:09:33] For a simple AND gate or OR gate, one linear decision boundary is enough to divide the outputs of class 0 from class 1. This holds for both AND and OR. For the XOR gate, the class found that no single line or decision boundary can divide the two classes, because XOR is not a linearly separable problem: a linear boundary is not enough to separate the region for class 0 from the region for class 1. With hidden layers, this problem gets solved.

[00:10:33] When the problem is solved, the input space has been mapped into another space. Writing h1 as a function of x means x is now represented through the hidden layer, and that is a different representational space. h2 is a function of h1, which is again a different representational space. So x_i is transformed again and again: it starts in the input space, which is one representational space, and is transformed into another, and then another. The hope is that through these transformations, starting from the input space, there is some space where

[00:11:36] a linear boundary separates the outputs of XOR. Once a representational space gives a linear decision boundary for the input, the result is projected back [heard: "batch"] into the output space. The instructor says the input space and the output space are the same; the representational space is used only so that the data become linearly separable. That is the fundamental idea.

### Coming up: how the network learns

[00:11:36] The next question is how a neural network with hidden layers learns. The class has already seen ordinary perceptron learning,

[00:12:37] the different loss functions to be minimized, and what forward propagation and backward propagation are. Today the class learns these in more detail.

### Questions on the representational space

[Q] [00:13:19] A student asks what the representational space is.

[A] [00:13:32] It is a different space. Suppose the data points in one space lie in some arrangement. When a transformation is applied, a non-linear transformation, the points are projected into some other plane, because the activation function is used to transform them. Even in the simple case, y hat was w transpose x_i [heard: "West YXI"], and then the output was the sigmoid of that sum [unclear: "Zate was sigmoid of this"; most likely z = w transpose x_i and a = sigmoid(z)]. That is a transformation. In the same way, when a transformation is done with some activation function, the orientation of the same data points changes

[00:14:36] because of the transformation. When the input data points go through the transformation, the same points are represented in a different representational space. The instructor gives an easy example: a point (1, 2), defined in two dimensions, 1 unit along the x-axis and 2 units along the y-axis. Asked to project it into three-dimensional space, one would simply write it with a third coordinate [unclear: written by hand; most likely (1, 2, 0)]. So the same point can be represented in a higher dimension. And if the point is scaled, the same point may be represented by other numbers [unclear: the scaled coordinates were written by hand and not read out].

[00:15:45] This is called a transformation. The point itself does not move; only a separate space has been introduced. That is the higher-dimensional space the instructor meant by the representational space. Sometimes it can also be a lower-dimensional space. The point is that the representational space is different: in the original space the data points are not linearly separable, so hidden layers are introduced in the hope that in some different representational space the points can be linearly separated.

[Q] [00:16:30] The same student asks whether this means the data are being taken to different dimensions.

[A] [00:16:36] The instructor says "dimension" is too strict a word [unclear: captions say "your dimension will be very strict"]. The right way to say it is that the data points are moved into a different representational space. The student says that is understood.

[Q] [00:16:50] Another student asks which matrix operation this is, in theory: is it a change of basis of the vectors, or something else?

[A] [00:17:04] The operation is the transformation through the activation function: the orientation changes because non-linear activation functions are introduced. The instructor compares it with polynomial regression, which the student will meet in machine learning, where x [heard: "**"] can be

[00:17:32] projected using x squared or x cubed. That is a feature transformation. If x_i takes the values 1, 2, 3, 4, then x squared transforms them to 1, 4, 9, 16, and x cubed to 1, 8, 27, 64, and so on. That is one kind of representation. The difference is that these are still linear in nature, so they do not introduce any non-linearity. A neural network introduces non-linearity by using a non-linear activation function, mapping the points from the input space to a different representational space. So, mathematically, it is the activation function that does this.

[00:18:35] Why are activation functions needed? To transform the input space into some other representational space. Mathematically, the transformation is achieved by introducing non-linear activation functions. Polynomial regression just raises the power. Another example is the Gaussian transformation, where a point x_i is transformed using (x_i - mu) / sigma, or an exponential of it, something like e^(-(x_i - mu)^2 / (2 sigma^2)) [unclear: the exact form was written by hand; the captions give "XI minus mu by sigma" and "east to the power XI minus mu by"].

[00:19:37] Here mu is the mean of the data points and sigma is their standard deviation. This is another way to represent the data, another transformation function, the Gaussian one: it places each data point by its distance from the centre [unclear: captions say "making a data point equidistance from its center"]. So there are several kinds of transformation that change the orientation of the data points in the plane.

[Q] [00:20:16] The same student asks a side question: in polynomial regression, could an activation function be used instead of x squared or x cubed, and would that still be linear?

[A] [00:20:25] No. Then it would no longer be polynomial regression. In polynomial regression the linear boundary remains [unclear: captions say "whenever you introduce the C"]. The instructor says polynomial regression only changes the order, the degree, of the equation (the captions say "polynomial regression is again nonlinear" here, but the point being made, here and just before, is that polynomial regression stays linear in the sense that matters for regression).

[00:20:55] Strictly speaking, whenever non-linearity is to be introduced, non-linear activation functions have to be used. Even if some transformation is used in polynomial regression, such as a kernel transformation with a Gaussian kernel, an RBF kernel [heard: "RBA"], or a Laplace transformation, that transformation has to be inherently linear to qualify as regression, because regression [heard: "regulation"] is itself a linear transformation. To introduce non-linearity, a non-linear activation function must be used, and the transformation has to be non-linear. In a neural network, each neuron is in fact linear regression

[00:21:56] plus an activation. What the class has learned is, as a small example for a two-input system, y = w1 x1 + w2 x2 + b. This is linear regression [the part ends here, mid-explanation; the student's "Yeah" at 00:22:15 is the last line].
