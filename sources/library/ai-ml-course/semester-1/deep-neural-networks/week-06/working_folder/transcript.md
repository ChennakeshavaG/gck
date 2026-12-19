# Transcript: Deep Neural Networks, week 6

Lecture held 2026-12-06, about 00:00:06 to 02:19:22: deep feedforward networks (why hidden layers and nonlinearity, a one-neuron forward and backward pass worked by hand, a 2-3-2-1 network worked by hand with the three backpropagation rules, activation functions and the vanishing gradient, parameter counts, the training algorithm, depth and width, and design and training practice). Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "M page N" is `../module5-dfnn.pdf`, typed out in `slides.md`; the class notes, the numerical deck and neural-modelling.docx are typed out in `materials.md`.


---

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

---

## Part 2 of 7 (00:22:20 to 00:38:30)

This part opens in the middle of the instructor's answer to a student's question about polynomial regression and nonlinearity (begun at the end of part 1). The instructor finishes the point that a neural network is linear regression plus a nonlinear activation, then turns to how a network is trained. The rest of the part works through the one-neuron example from the document `neural-modelling.docx` (section "Simplified Math Example: One Neuron"): the forward pass in full, the update rule for the weight and the bias, the problem that the loss contains no weight or bias directly, and the first step of the backward pass, the derivative of the loss with respect to the output. There are no slides in this part; the instructor works on the document and writes on screen.

### Neural networks as linear regression plus a nonlinearity (end of the answer from part 1)

[00:22:20] The instructor continues the example from part 1. For a two-input system, linear regression gives y = w1 x1 + w2 x2 + b. The question is what transformation is applied to it. For a sigmoidal transformation the output becomes

$$y = \frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2 + b)}}.$$

This is what the class was already doing: linear regression, after a nonlinear sigmoid transformation, becomes logistic regression, that is, binary classification. So linear regression plus a nonlinearity is a neural network.

[00:22:20] This is why there is no point in putting a nonlinear activation function into plain polynomial regression: there are other methods for that. When the data points are nonlinear, that is when advanced models such as neural networks are worth using. [Class] [00:23:34] A student says okay.

### Setting up the training example: one neuron, one input (neural-modelling.docx)

[00:23:38] The instructor says the class will now see how training works, and opens a note (the document `neural-modelling.docx`) to explain it. The instructor checks that the page is readable on the black background; students say it is.

[00:25:03] The instructor plans two examples to formulate the problem: one with a single input and one with two inputs. The first is the single-input case. Consider a single neuron with one input, one weight, one bias and a sigmoid activation function:

- input x = 2
- weight w = 0.5
- bias b = 0.1
- activation function: the sigmoid, $\sigma(z) = \frac{1}{1 + e^{-z}}$
- target output t = 0.8
- loss function: the mean squared error, $L = \frac{1}{2}(y - t)^2$ [heard: "POPPOPPU into" for "half into"]

[00:26:06] The loss is written as (y minus t) squared because y is the predicted value and t is the actual value, and the difference between them is squared.

### Training has two parts: the forward pass and the backward pass

[00:26:06] The instructor asks the class to listen very carefully: training a neural network is broken into two parts, the forward pass and the backward pass. In the forward pass the network only predicts the output. The instructor copies the given values (x = 2, w = 0.5, b = 0.1, the sigmoid, t = 0.8 and the loss function) into a working area on screen to make the steps easier to follow.

[00:28:13] The purpose of the forward pass is to calculate the predicted value and compute the loss. Every neural network's training is made of these two things, the forward pass and the backward pass. The backward pass is done through what is known as back propagation, and back propagation is achieved through something the class already knows: gradient descent. For the moment the instructor concentrates on the forward pass, how the value of y is predicted.

### The forward pass, worked

[00:29:15] Step 1, the weighted sum. There is only one input, so

$$z = wx + b = 0.5 \times 2 + 0.1 = 1.1.$$

[00:29:15] Step 2, the sigmoid transformation of z:

$$y = \sigma(z) = \frac{1}{1 + e^{-1.1}} \approx 0.75.$$

[00:30:15] This y is the predicted value. The actual value, the target, was 0.8. Step 3, the loss, from the loss function:

$$L = \frac{1}{2}(0.75 - 0.8)^2 = \frac{1}{2}(-0.05)^2 = 0.00125.$$

So there is a loss: the actual value should have been 0.8, but the network predicted 0.75.

[00:31:16] The question is how to minimise this loss: the error must go down from 0.00125 to some new, lower value. That is where back propagation comes in. In the forward pass the class has calculated y and computed the loss, and here the forward pass is complete.

### The only way to reduce the loss: change the parameters

[Instructor asks] [00:31:16] What is the only way to reduce this loss?

[00:31:16] The instructor answers: the only way is to modify the parameters taken at the start, because there is nothing else to change. Those parameters were two: the weight on the input x, initialised to 0.5, and the bias, initialised to 0.1 (the instructor calls the bias "the weight associated with the bias"). Back propagation adjusts this weight and this bias, modifying the parameters of the network so that the error goes down. (The instructor said "goes up" here, a slip: the aim stated throughout is to reduce the error.)

[00:32:20] To do that, one must find the derivative of the loss function with respect to the weight, and the derivative of the loss function with respect to the bias. Then these gradients are used to compute the new weight and bias (the instructor said "the new loss"; the formulas that follow are for the new weight and bias). This is the gradient descent update:

$$w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b_{\text{old}} - \eta \frac{\partial L}{\partial b},$$

where $\eta$ is the learning rate.

[00:33:26] The old weight and the old bias are known (0.5 and 0.1), and a learning rate will be given, so those values can be filled in. The only work that remains is to find the gradient of the loss with respect to the weight and the gradient of the loss with respect to the bias. Back propagation is what gives these: how to find the derivative of the loss function with respect to the weight, and with respect to the bias [heard: "bikes"].

### The loss has no w or b in it directly

[00:34:27] The instructor says there is a very important thing to note here [heard: "to MOHITE share"].

[Instructor asks] [00:34:27] Does the loss function have any w in it? Does it have any b [heard: "beta"]?

[00:34:27] Looking at the equation $L = \frac{1}{2}(y - t)^2$ closely, there is no direct connection to w or b. So how can the derivative be taken, when this equation does not contain w or b directly? That is the problem faced when taking the partial derivative of this loss function: the aim is its partial derivative with respect to the weight and with respect to the bias, but the loss has no w and no b in it.

[00:35:28] So instead, the first thing computed is the derivative of the loss function with respect to y.

### The first backward step: the derivative of the loss with respect to y

[Instructor asks] [00:35:28] When the partial derivative of the loss function with respect to y is taken, what does it become?

[00:36:44] The instructor waits for an answer and repeats that the class is only finding the partial derivative of this loss function. No answer from the class is recorded. From about 00:36:44 to 00:38:30 the instructor works on screen in near silence (only a few words are captured), bringing the expression into the working area.

[00:38:30] The instructor restates the point: as can be seen, there is no direct relationship between the loss function and the weight and bias. The loss equation contains only $\frac{1}{2}(y - t)^2$, so the class finds $\frac{\partial L}{\partial y}$ first; why this is done will become clear soon. The derivative of the loss with respect to y is simply y minus t. The instructor begins writing out the derivative of $\frac{1}{2}(y - t)^2$ with respect to y step by step.

The part ends here, in the middle of that derivation; part 3 continues it.

---

## Part 3 of 7 (00:39:32 to 00:57:30)

This part finishes the backward pass of the one-neuron example (one input x = 2, weight w = 0.5, bias b = 0.1, sigmoid activation, target t = 0.8, learning rate 0.1), which is the worked example in `neural-modelling.docx` under "Simplified Math Example: One Neuron". The instructor works out each link of the chain rule, multiplies them to get the gradients of the loss with respect to the weight and the bias, updates both, and explains why the chain rule is what makes backpropagation possible. Two students ask about repeating passes, a direct formula in place of the calculus, and overfitting. The instructor then explains epochs and the second pass, and starts a bigger example: a network with 2 inputs, a hidden layer A of 3 neurons, a hidden layer B of 2 neurons and 1 output. This is the worked example in the class notes (`dfnn-class-notes.pdf`, section 6, page 6). The part ends partway through setting out that network's starting weights.

### The backward pass of the one-neuron example: dL/dy (neural-modelling document)

[00:39:32] The loss is L = (1/2)(y - t)^2. When it is differentiated with respect to y, the 2 that comes down from the square cancels the 1/2. The inner part, y - t, differentiated with respect to y gives 1 (the derivative of y is 1 and the derivative of the constant t is 0). So the derivative of the loss with respect to the output is

$$\frac{\partial L}{\partial y} = y - t = 0.75 - 0.80 = -0.05.$$

The instructor asks whether the class follows why this is so.

### dy/dz: the slope of the sigmoid

[00:40:33] The output y is the sigmoid of z, y = sigma(z), because the neuron applies the sigmoid transformation to z. So the next step is the partial derivative of y with respect to z. This is the derivative of the sigmoid, and the derivative of the sigmoid activation is the function itself multiplied by 1 minus the function:

$$\frac{\partial y}{\partial z} = \sigma(z)\,(1 - \sigma(z)) = 0.75 \times (1 - 0.75) = 0.1875.$$

### dz/dw, and multiplying the links (the chain rule)

[00:41:33] The last step uses z = w x + b. Because x is in this equation, dz/dw can be computed, and it is simply x, which is 2. The instructor asks the class to observe what happens when the three values are multiplied: this is the chain rule. In (dL/dy)(dy/dz)(dz/dw), the dy cancels with dy and the dz cancels with dz, which leaves the derivative of the loss with respect to w:

$$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial y}\cdot\frac{\partial y}{\partial z}\cdot\frac{\partial z}{\partial w} = -0.05 \times 0.1875 \times 2 = -0.01875.$$

### dz/db and the gradient for the bias

[00:42:38] The equation for z also contains b, so dz/db can be computed too. It is 1: the w x part gives 0, and the derivative of the bias with respect to itself is 1. Applying the chain rule again, dL/db is the same product with the last factor 2 replaced by 1, so only the first two factors remain:

$$\frac{\partial L}{\partial b} = \frac{\partial L}{\partial y}\cdot\frac{\partial y}{\partial z}\cdot\frac{\partial z}{\partial b} = -0.05 \times 0.1875 \times 1 = -0.009375.$$

Now dL/db and dL/dw are both known. With a chosen learning rate, each is multiplied by the learning rate, and since the old values are known, the new w and the new b follow.

### Why backpropagation works: each quantity is a function of the one before

[00:43:43] The instructor asks for questions and calls this a very simple, straightforward thing. The important point is this: what is needed is the derivative of the loss with respect to the weight and with respect to the bias, but there is no direct connection between the loss and the weight. Each quantity is a function of the previous one, so the chain rule holds, and that is why backpropagation can be done: the derivatives are found one at a time, going backward, and multiplied together.

[00:44:43] As said the first time, with L written in terms of y, first dL/dy is calculated [heard: DLDWDY]. Then, since y is the sigmoid of z, dy/dz is found. Finally, since z = w x + b, dz/dw is found. With all three values in hand, multiplying them together gives back dL/dw. First dL/dy, then dy/dz, then dz/dw; the product is dL/dw.

[00:45:44] This is how the gradient is reached indirectly, and that is backpropagation. Even with many hidden layers the same idea applies, because each layer is a function of the previous layer, so backpropagation proceeds the same way. The instructor stresses that this is very important.

### Questions: repeating the passes, and a direct formula

[Q] [00:46:10] A student asks whether this means the forward pass and the backward pass are done continuously, again and again.

[A] [00:46:14] The instructor says what was just done is the backward pass, because it adjusts the weights.

[Q] [00:46:21] The student asks whether the passes are repeated to minimise the loss.

[A] [00:46:24] Yes. The instructor says this will be shown in the last part of the example, and recaps that the chain rule was applied to find these values.

[Q] [00:46:47] Another student asks a different question. In machine learning, after applying gradient descent to linear regression, there is a formula for the theta (weight) values, followed by the forward pass again. Is it the same here?

[A] [00:47:04] The instructor says the theta values are the same thing, and the same formula is being used here.

[Q] [00:47:09] The student asks whether the calculus can be skipped. For simple functions like this one it is easy, but when the network becomes complex, is there a ready formula that gives the theta values directly?

[A] [00:47:25] Yes, the instructor will show that in the next example.

### The update, and the end of epoch 1

[00:47:32] This completes the problem. With dL/dw and dL/db known, the gradient update formula is applied. The learning rate in this example is 0.1:

$$w_{\text{new}} = w - \eta\,\frac{\partial L}{\partial w} = 0.5 - 0.1 \times (-0.01875) = 0.5 + 0.001875 = 0.501875,$$

$$b_{\text{new}} = b - \eta\,\frac{\partial L}{\partial b} = 0.1 - 0.1 \times (-0.009375) = 0.1 + 0.0009375 = 0.1009375.$$

So the weight changes from 0.5 to 0.501875 (the instructor reads it as about 0.5018) and the bias from 0.1 to 0.1009375 [heard: 0.10093 seconds]. This is the end of epoch 1, the first iteration: one forward pass and one backward pass complete one epoch.

[00:48:34] When the code says to train for 300 epochs, this forward and backward pass happens 300 times: the loop is repeated 300 times.

### Question: overfitting in deep learning

[Q] [00:48:48] A student asks whether underfitting and overfitting can happen in deep learning too, for example whether increasing the number of epochs will increase overfitting.

[A] [00:48:56] Yes; the instructor will come to overfitting and underfitting later. The point here is how the loss is minimised.

### Pass 2 and repeating until the loss is small enough

[00:49:06] In pass 2, z = w x + b is computed again, now with the new weight and bias. In the first epoch z was 0.5 x 2 + 0.1. In the second epoch it is

$$z_2 = 0.501875 \times 2 + 0.1009375,$$

and again y = sigma(z_2).

[00:50:10] This gives a new value of y, and the loss (1/2)(y - t)^2 is calculated again and minimised again by backpropagation, and so on. Earlier the loss was 0.00125. With the new weights, if the calculations are done, the loss is found to decrease. The loss keeps decreasing. There may be a threshold, for example 0.0001, and the process is repeated again and again until the error reaches that level.

[00:51:15] In the end the goal is reached: y and t are approximately equal, and training stops. This calculation was done with only a single neuron. The instructor next moves to something more complex: two inputs and more hidden layers (the instructor first says three hidden layers; the network drawn has two hidden layers, of three and two neurons).

[Instructor asks] [00:51:15] Has the class understood how the whole calculation works out?

[Class] [00:51:57] A student says yes.

### A bigger network: 2 inputs, layer A of 3, layer B of 2, 1 output (class notes, page 6)

[00:51:59] The instructor says the same material is in the slides as well, and turns to what happens when the network is made bigger.

[00:52:39] Before moving on, the instructor sets out the assumptions, that is, what kind of network is being handled. There are two inputs, x1 and x2, so two features. There is a hidden layer A and a hidden layer B.

[00:53:22] Hidden layer A has three neurons [heard: has Teams] and hidden layer B has two, and there is one output. The neurons of layer A are called a1, a2, a3, and those of layer B are b1, b2. The inputs are x1 = 0.5 and x2 = 0.8. The target, the ideal output, is

[00:54:29] t = 0.9, and the learning rate is 0.5. The layer A weights from x1 (to a1, a2, a3) are taken as 0.2, -0.4 and 0.3. Similarly x2 has weighted connections (the instructor changes pen colour for them): 0.5,

[00:55:30] 0.1 and -0.2. These can also be written in matrix form. Layer A also has biases: one bias input connected to all three neurons, with values 0.1, -0.1 and 0.2.

In matrix form (rows are x1 and x2, columns are a1, a2, a3):

$$W_A = \begin{pmatrix} 0.2 & -0.4 & 0.3 \\ 0.5 & 0.1 & -0.2 \end{pmatrix}, \qquad b_A = (0.1,\ -0.1,\ 0.2).$$

[00:56:29] Layer B has weights too, coming from a1, a2 and a3. Each neuron of layer A connects to both neurons of layer B, so each has two weights. From a1 the weights are 0.3 and -0.2.

[00:57:30] From a2 they are 0.1 and 0.4. From a3 they are -0.5 and 0.2. The instructor notes these values are assigned at random. Layer B also has biases: one bias connected to b1 and one connected to b2, with values 0.05 and -0.05 [heard: minus 0.65; the class notes give -0.05].

In matrix form (rows a1, a2, a3; columns b1, b2):

$$W_B = \begin{pmatrix} 0.3 & -0.2 \\ 0.1 & 0.4 \\ -0.5 & 0.2 \end{pmatrix}, \qquad b_B = (0.05,\ -0.05).$$

The part ends here, while the instructor is setting out the network's values; part 4 continues with the output weights.

---

## Part 4 of 7 (00:58:38 to 01:17:05)

This part finishes the larger worked network the instructor has been building on the board (2 inputs, 3 neurons in layer A, 2 in layer B, 1 output, all sigmoid). The instructor adds the output weights and bias, asks how many weights and biases the network must learn, and then moves to the typed worked example in the class notes (`dfnn-class-notes.pdf`, pages 6 to 8): the forward pass layer by layer, the loss, and the three rules for backpropagation. The part ends partway through the backward pass for layer A. The worked values below were checked against class notes pages 6 to 8; where the captions give a different number, the notes' value is written and the heard one marked.

### Finishing the network on the board: output weights and bias

[00:58:38] The network now has many values and has become somewhat complex. The output neuron must be connected to layer B, so there are two output weights, one from B1 and one from B2. The instructor sets them to 0.6 and -0.3 [heard: minus 0.6; class notes page 6 give -0.3, and the instructor later says 0.3]. There is also one bias connected to the output neuron, so it too has a weight, set to 0.1. With this the whole network is complete, with a lot of weights and biases.

[00:58:38] The instructor asks the class to picture the shape of the network, layer by layer. As spoken, the layer sizes were given as 3, then 4, then 3, then 1 [unclear: the network on the board and in class notes page 6 is 2 inputs, 3 neurons in layer A, 2 in layer B and 1 output, so the instructor seems to have counted bias nodes in with the layers, or mis-spoke].

[Instructor asks] [00:59:44] How many weights and biases does the network need to learn? The instructor starts a rough count aloud (three plus four, then three, then one) without reaching a clear total, and stresses only that there are many weights and biases, and that all of them are to be updated. [For reference, from the network in class notes page 6: layer A has 2 x 3 = 6 weights and 3 biases, layer B has 3 x 2 = 6 weights and 2 biases, and the output has 2 weights and 1 bias, so 20 values in all. The instructor did not state this total.]

### The forward pass: what to compute, layer by layer

[01:00:50] To update all these values, the first step is to compute the z values coming into each neuron of layer A, then take the sigmoid of each. Then the same is done for layer B, and then for the output. Layer A is layer one, layer B is layer two.

[Instructor asks] [01:00:50] What is the calculation for layer one in the forward pass?

[01:01:59] The instructor answers: for each neuron in layer A,

z = x1 * w + x2 * w + bias

where each w is the weight connecting that input to that neuron [heard: "X1 into West plus X2 into West"]. This is done for each of A1, A2 and A3, because each has its own output, and the sigmoid is taken of each. For A1 the calculation is

z_A1 = 0.5 * 0.2 + 0.8 * 0.5 + 0.1 = 0.6

[01:03:08] A1's bias is 0.1. The weight connecting x1 to A1 and the weight connecting x2 to A1 are the ones taken, and the products are added together. The instructor says that working all of these out by hand would take most of the class time, so it is better to open the prepared notes.

### The worked example in the class notes (class notes pages 6 and 7)

[01:04:39] On screen are the given values and the forward pass (class notes pages 6 and 7). The network is the one built on the board; all neurons use sigmoid, and the loss is

L = 1/2 (o - t)^2

The given values, as on class notes page 6:

- Inputs: x1 = 0.5, x2 = 0.8. Target: t = 0.9. Learning rate: eta = 0.5.
- Layer A weights from x1: 0.2, -0.4, 0.3; from x2: 0.5, 0.1, -0.2. Layer A biases: 0.1, -0.1, 0.2.
- Layer B weights from a1: 0.3, -0.2; from a2: 0.1, 0.4; from a3: -0.5, 0.2. Layer B biases: 0.05, -0.05.
- Output weights from b1: 0.6; from b2: -0.3. Output bias: 0.1.

[01:04:39] For layer A, x1 times its weight plus x2 times its weight, plus the bias, gives z for A1, and likewise for A2 and A3. Then the sigmoid of each z is taken:

sigma(z) = 1 / (1 + e^(-z)), so for A1, sigma(0.6) = 1 / (1 + e^(-0.6)) = 0.645656.

From class notes page 7, layer A:

| Neuron | z | Output sigma(z) |
| --- | --- | --- |
| a1 | 0.5(0.2) + 0.8(0.5) + 0.1 = 0.6000 | 0.645656 |
| a2 | 0.5(-0.4) + 0.8(0.1) + (-0.1) = -0.2200 | 0.445221 |
| a3 | 0.5(0.3) + 0.8(-0.2) + 0.2 = 0.1900 | 0.547358 |

[01:05:42] Layer B is connected to A1, A2 and A3. The outputs of A1, A2 and A3 are already known, so they are multiplied by their weights to compute B1. B2 is connected to the same values, and the layer A outputs times their weights give B2. The output neuron is connected to B1 and B2, so their outputs are multiplied by the corresponding weights and the bias is added. From class notes page 7:

| Neuron | z | Output |
| --- | --- | --- |
| b1 | 0.6457(0.3) + 0.4452(0.1) + 0.5474(-0.5) + 0.05 = 0.01454 | 0.503635 |
| b2 | 0.6457(-0.2) + 0.4452(0.4) + 0.5474(0.2) + (-0.05) = 0.10843 | 0.527081 |
| o | 0.5036(0.6) + 0.5271(-0.3) + 0.1 = 0.24406 | 0.560713 |

[01:05:42] So the output is 0.560713. Up to this step (step 2 in the notes) is the forward pass. The target was 0.9, and this is the output the network actually gave.

[01:06:47] Then the loss is computed:

L = 1/2 (0.5607 - 0.9)^2 = 0.057558

### No shortcut for the forward pass

[01:06:47] The instructor asks whether everyone has followed how these values come out for a bigger network. For the forward pass there is no trick: the calculations have to be done, using the formula to compute each value and then taking the sigmoid. Only backpropagation has a trick. The principle is simple: the outputs of layer one are the inputs of layer two (layer B), and the output neuron is connected to layer B, so what is computed in one step is used in the next.

[01:07:47] Where do the weights such as 0.2, 0.5, 0.1, -0.4 come from? They are all given in the problem: the values of x1 and x2, the layer A weights and biases, the layer B weights and biases, and the output weights. Everything is given; the student only has to apply the formula to those values.

[01:08:49] Again: for the forward pass, substitute the values into the formula, and keep in mind that the output of the previous layer is the input to the next layer. That is the one principle used here. Then the loss is computed.

### The backward pass: three rules (class notes page 5)

[01:08:49] Now comes the backward pass. There is a very simple set of rules to apply for backpropagation, because taking so many derivatives by hand is not practical. The instructor recalls a student's earlier remark about linear regression: for each feature there is one formula, the gradient times the corresponding feature value. To find W1 the slope is multiplied by X1; to find theta 2, it is multiplied by the corresponding feature X2.

[01:09:52] Here too there is a pattern, though not one direct formula, and the instructor will teach a trick for using the values. The instructor will share these notes, but writes the rules out on the slide anyway, and calls this very important: remember it and the computations become easy; otherwise they become very difficult. The rules, as on class notes page 5:

[01:09:52] **Rule 1 (output neuron).** The error term d of the output neuron [heard: "derivative of the loss function with respect to T"]:

d_o = (o - t) x (slope of o)

[01:10:53] This is the final step: output minus target, times the slope of the output.

**Rule 2 (hidden neuron).** For a hidden neuron:

d = (sum over the next layer of d x connecting weight) x (slope of this neuron)

As in gradient descent, for whichever neuron is being updated, take the sum of the next layer's d times the connecting weight, then multiply by the slope of this neuron. The slope is multiplied every time.

[01:11:55] **Rule 3 (any weight).** For any weight, with any number of hidden layers:

gradient = (output of the neuron it comes from) x (d of the neuron it goes into)

and the bias gradient is d itself. The output of the neuron the weight comes from is already known from the forward pass. [unclear: the instructor then says to multiply "the heat with the bias of the neuron imposing", most likely a restatement of the same rule: the incoming output times the d of the neuron the weight goes into.]

[01:12:55] These three are what is needed: the gradient of a weight is the output of the neuron it comes from times the d of the neuron it goes into, and the d of a hidden neuron is the sum of the next layer's d times the connecting weights, times the slope of this neuron. With these three rules every value in backpropagation can be computed easily.

### Backward pass on the example: output neuron (class notes page 8)

[01:12:55] For the output neuron, Rule 1 applies.

[01:13:59] The slope of the sigmoid is output x (1 - output), written o(1 - o), because the output is a sigmoid. So

d_o = (o - t) x o x (1 - o) = (0.5607 - 0.9) x 0.5607 x 0.4393 = -0.083571

That is, the error times the slope of the final output gives d_o.

### Backward pass: layer B (class notes page 8)

[01:13:59] Layer B is the first hidden layer met going backward, so Rule 2 is used for each of its neurons: work out the carried error, meaning how much of the error reaches that neuron. For b1, the error -0.083571 carried from the output is multiplied by its weight, 0.6.

[01:14:59] For b2, the same error is multiplied by its weight to the output. That gives the total error reaching each neuron. Then the slope is out x (1 - out): the neuron's output times one minus its output, because this is again a sigmoid. The derivative of the sigmoid is the function itself times one minus the function [heard: "the derivative of the function itself into 1 minus its derivative"]: sigma'(z) = sigma(z)(1 - sigma(z)). Since out is sigma(z), the slope is written out x (1 - out).

[01:16:02] So d is computed this way: the error is carried back through the output weights 0.6 and -0.3 [heard: 0.6 and 0.3], then multiplied by each neuron's slope. From class notes page 8:

| Neuron | Carried error | Slope = out(1 - out) | d |
| --- | --- | --- | --- |
| b1 | -0.08357 x 0.6 = -0.05014 | 0.24999 | -0.012535 |
| b2 | -0.08357 x (-0.3) = 0.02507 | 0.24927 | 0.006249 |

[01:16:02] This is Rule 2, and this is why the three rules matter. For the output neuron: output minus target, times the slope of the output [heard: "slow POPPOPPU"], where that slope is the derivative of the sigmoid. For a hidden neuron: the sum of the next layer's d times the connecting weight (how much error comes from the layer after it, times the weight joining them), times the slope of this neuron, which again is the slope of the sigmoid activation. That is why Rule 2 is used here.

### Backward pass: layer A (class notes page 8)

[01:17:05] Layer A is another hidden layer, not the final layer, so Rule 2 is used again. The errors coming into it are the layer B d values, -0.012535 [heard: minus 0.112535] and 0.006249, which the instructor rounds to 0.00625. Each is multiplied by its connecting weight, the products are added, and the result is multiplied by the slope, out x (1 - out). From class notes page 8 (shown on screen; the instructor had not read out these rows when the part ends):

| Neuron | Carried error | Slope | d |
| --- | --- | --- | --- |
| a1 | -0.01253(0.3) + 0.00625(-0.2) = -0.00501 | 0.22878 | -0.001146 |
| a2 | -0.01253(0.1) + 0.00625(0.4) = 0.00125 | 0.24700 | 0.000308 |
| a3 | -0.01253(-0.5) + 0.00625(0.2) = 0.00752 | 0.24776 | 0.001862 |

The part ends here, partway through the layer A backward pass; part 5 opens with a student's question about whether this kind of problem comes in the exam.

---

## Part 5 of 7 (01:18:14 to 01:37:36)

This part finishes the backward pass of the large worked example (2 inputs, 3 neurons in layer A, 2 in layer B, 1 output, all sigmoid; class notes pages 6 to 9), with a student question on how much of this the exam will ask. The instructor goes over where each of the three backpropagation rules is used, the weight update, and the count of 20 parameters. Then the instructor returns to the module PDF: the limits of a linear model and the XOR problem (M pages 4 to 8), the common activation functions and their formulas (M page 11), the table of their properties (M page 12), the vanishing gradient problem, using different activation functions in different layers, and why ReLU works well (M page 13), up to sparse activation.

### Course notes

- [01:18:41] Exam: a network as large as the worked example will not be set. A smaller one, or a portion of one problem (for example only the forward pass, or only the backward pass with the forward values given), can come.

### How much of this the exam will ask (class notes pages 6 to 9)

[Q] [01:18:14] A student asks whether the exam will really need this kind of calculation, with a forward pass and a backward pass.

[A] [01:18:19] The instructor says a network this complex, with so many layers and neurons and so many weights and biases to compute, will not be given. Simpler examples like the one shown at the beginning of the class can come. The question might ask for the computation only up to layer two, so the student stops there and does not solve the whole problem. It might ask only for the forward pass. Or the forward pass values might already be provided (for example the Z values of the output), so that only backpropagation is asked. A portion of a problem may be given, not the whole problem. The instructor teaches the whole problem so that the class knows the rule. It is not difficult, only time consuming.

### Recap of the backward pass through layer B and layer A (class notes page 8)

[01:19:25] The instructor says there is no real difficulty. For each neuron, the previous error is taken, and the question is how much of that error is contributed through B1 and B2; that is why the error is multiplied by the weights. The slope is very simple, because the output values are already known from the forward pass. The slope of a sigmoid neuron is out times (1 minus out). For B1, "out" is the output of B1; for B2, it is the output of B2. The outputs of B1 and B2, of A1, A2 and A3, and of the output neuron O were all obtained in the forward pass. So the slope of B2 is 0.527081 times (1 minus 0.527081), because that output is already the sigmoid of its Z.

[01:20:27] So there is no need to find the derivative again: the formula is used directly with values already obtained. The slope of each neuron is its output times (1 minus its output), for B1 and B2 and likewise for A1, A2 and A3. Multiplying the carried error by the slope gives the d (the error term) of that neuron. The carried error comes from the weights that connect B1 and B2 to A1: each weight times the amount of error coming from B1 or B2. This is a weighted error calculation.

[01:21:29] For A1, the weighted error comes back from B1 and B2: this is backpropagation, using the weighted error of layer B to find the error at A1. The error -0.012535 [heard: 0 minus 0.125] comes from B1, so it is multiplied by the weight connecting A1 to B1 (0.3). The error 0.00625 comes from B2, so it is multiplied by the weight connecting A1 to B2 (-0.2). The weighted sum is the total error from B1 and B2 that propagates to A1:

```text
carried error at a1 = (-0.01253)(0.3) + (0.00625)(-0.2) = -0.00501
slope at a1         = out_a1 (1 - out_a1) = 0.22878
d_a1                = -0.00501 x 0.22878 = -0.001146
```

The slope of A1 is found from the output of A1, and multiplying the two gives the error value for A1. (In part 4 the instructor noted that 0.006249 is rounded to 0.00625.)

### Where each rule is used, and the gradients (Rule 3)

[01:22:33] Only in the final step is Rule 3 used, on reaching the first position [unclear: "first mode", likely first node or first layer], the input layer, where the gradients of the weights and biases are calculated. The instructor sums up: in the output layer, Rule 1; in the hidden layers, Rule 2; and at the input end, where the gradient of each weight and bias is calculated directly, Rule 3. Rule 3 says: the gradient of a weight is the output of the neuron it comes from times the d of the neuron it goes into, and the gradient of a bias is the d of its neuron. The values computed in the earlier steps are read off and put into this formula; the work is only implementing the rules. (The class notes on page 8 apply Rule 3 to every weight in the network, output weights and layer B weights included, not only to the input layer weights.)

```text
Rule 1 (output neuron): d = (o - t) x slope of o
Rule 2 (hidden neuron): d = (sum over next layer of d x connecting weight) x slope of this neuron
Rule 3 (any weight):    gradient = (output of the neuron it comes from) x (d of the neuron it goes into)
                        bias gradient = d
slope of a sigmoid neuron = out x (1 - out)
```

### The weight update and the 20 parameters (class notes page 9)

[01:23:36] After the gradients are found, the weights are updated. The table shows the old weights and the new weights, using the known formula:

$$w_{\text{new}} = w_{\text{old}} - \eta \times \text{gradient}$$

In this way all the parameters are revised. The instructor counts them: 1, 2, 3, up to 20 (6 weights and 3 biases into layer A, 6 weights and 2 biases into layer B, 2 weights and 1 bias into the output). A problem this big will never come in the exam, the instructor assures the class, but the class must know how the values are calculated: how the forward pass is calculated and how the backward pass is calculated.

[01:24:38] Earlier a student had pointed out that taking the derivative for so many values by hand is not practical, and asked if there is a formula. That is why the instructor came up with these formulas, which can be applied directly if this kind of problem comes. It is simple mathematics. The class should remember the three rules and compare the solved problem (everything has been shared) against them, to see when Rule 1, Rule 2 and Rule 3 are used. Every rule has a formula, and the work is replacing the symbols in the formulas with the values.

[01:25:38] The instructor asks where the class finds it overwhelming, and offers to explain. Both methods have been shown: the derivative method, and the direct formula method.

[Q] [01:26:21] A student checks an understanding: in the backward pass there is an error for each and every hidden layer and every neuron, and the biases are updated in the backward pass too, for all of them.

[A] [01:26:32] The instructor says yes, obviously: there is an error at every neuron, and the biases are updated too, because the weights and biases are both parameters.

### Back to the module: linear models and the XOR problem (M pages 4 to 8)

[01:26:40] The instructor goes back to the slides [unclear: "bit slide"] of the module PDF.

[01:27:07] This is what the class has done so far (M page 4). A linear model is a single neuron: $\hat{y} = f(w^T x + b)$. But many real-world relationships are non-linear, as discussed earlier. The XOR problem (M pages 5 and 6) has no linear boundary that separates the two classes. Non-linear activation functions were introduced to allow non-linear boundaries (M page 7): stack multiple neurons, in layers, with non-linear activations. The input representation is projected by the hidden layer into a separate representational space where the points become linearly separable. That was the idea behind introducing hidden layers [heard: seed and layers].

[01:28:08] On M page 8 the two panels are labelled "Input Space" and "Hidden Space". In the input space the XOR points are not linearly separable. After the hidden layer with units H1 and H2 is introduced, the points become linearly separable in the new space. The slide calls it hidden space; it can also be called representational space or latent space. There are many names for it.

### Common activation functions and their formulas (M page 11)

[01:29:09] The class already knows the different activation functions. One is the sigmoid; another is the hyperbolic tangent, tanh [heard: 10 hyperbolic]. Tanh gives values between -1 and +1. Sigmoid gives values between 0 and 1. ReLU gives 0 for negative values of Z and Z itself for positive values: it is max(0, Z). These three are different activation functions with different properties.

[01:30:12] How to compute them:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

$$\text{ReLU}(z) = \max(0, z)$$

If the question paper says the activation function is tanh, Z must be transformed with the tanh formula. Which formula to use depends on the activation function given in the question. If it says ReLU, take max(0, Z). With ReLU every negative value becomes 0, so there are no negative outputs; ReLU is used when negative values are not wanted. Positive values stay as Z itself.

### The properties of activation functions (M page 12)

[01:31:17] There is another activation function, leaky ReLU [heard: leaky renew], whose range is minus infinity to plus infinity. The instructor then goes through the properties table:

- **Range:** sigmoid (0, 1); tanh (-1, 1); ReLU [0, infinity); leaky ReLU (minus infinity, infinity).
- **Zero-centred:** sigmoid is not zero-centred. Tanh is zero-centred: it is symmetric about 0 because it ranges from -1 to 1. ReLU is not symmetric about 0, so it is not zero-centred. Leaky ReLU, ranging from minus infinity to infinity, passes through zero and is zero-centred [heard: zero syntax]. (The instructor said "ReLU" here, but the range and the table on M page 12 show leaky ReLU is meant.)

[01:32:18]

- **Differentiable:** sigmoid and tanh are differentiable at every point. ReLU and leaky ReLU are not differentiable at 0.
- **Vanishing gradient:** highest for sigmoid, moderate for tanh. ReLU and leaky ReLU are used mainly because of the vanishing gradient problem: they do not have it. That is why very deep neural networks switch to ReLU and leaky ReLU.

### The vanishing gradient problem

[01:32:18] Now the class can see what a vanishing gradient [heard: vanishing granny] is, from the worked example: each hidden layer gets the error propagated from the layer after it. If the number of layers is very large, say 40 or 50 hidden layers, the gradients will hardly change.

[01:33:18] The example had only two hidden layers, and already the error values were down in the fourth or fifth decimal place. With 50 hidden layers the change in the weights and biases will be very small, because the gradient will not change much. When the gradient does not change, the parameters are not updated. That is the vanishing gradient problem: in spite of many iterations the gradient does not change, so the parameters stay unchanged. The bottleneck is that the network does not learn. Learning stops, and the error stays fixed and does not reduce further. That is why the vanishing gradient problem is a very important problem in neural networks.

[01:34:23] Sigmoid and tanh suffer from the vanishing gradient problem. With one or two hidden layers, sigmoid and tanh are fine. In a very deep network with a very large number of hidden layers, the activation function is switched to ReLU [heard: redu] or leaky ReLU.

### Computational cost and typical use (M page 12)

[01:34:23] Computational cost is high for sigmoid and tanh and low for ReLU and leaky ReLU [heard: Ricky ReLU, Nicky ReLU]. It is low for ReLU because the value is got by a simple check at a point; for sigmoid and tanh [heard: TENNY] it is high because of the exponentials and the derivatives to compute.

[01:35:23] Typical use: sigmoid is normally used in the output layer; tanh in the hidden layers; ReLU and leaky ReLU in the hidden layers.

### Different activation functions in different layers

[01:35:23] Different layers can use different activation functions. In the output layer, softmax can be used for multi-class classification, and sigmoid for binary classification. The hidden layers may use a different activation function, such as ReLU, leaky ReLU [heard: RITIKA, Liquid] or tanh. All the layers need not use the same activation function: using sigmoid in the output layer does not mean every hidden layer must use sigmoid too. It is quite possible for sigmoid or softmax to be used in the output layer while the hidden layers use ReLU or leaky ReLU.

### Why ReLU works well (M page 13)

[01:36:32] The instructor goes through the reasons on M page 13.

- **It avoids the vanishing gradient.** The gradient is 1 for Z greater than 0, so it flows unchanged through the network. For positive values max(0, Z) is Z itself, so the flow is unchanged, and the vanishing gradient is reduced.
- **Computational efficiency.** There is no exponential in the function, only a simple max(0, Z), so its derivative is also easy. Sigmoid has an exponential, and tanh has the hyperbolic tangent; ReLU has only max(0, Z), so ReLU computes faster.

[01:37:36]

- **Sparse activation.** Many neurons output exactly 0. The weights and biases of a neuron can be negative, so the computed Z can be negative too, and any negative Z is replaced by 0. Since many negative values can come up, many neurons output exactly 0. Many neurons giving 0 creates sparsity: sparsity means the matrix (the instructor said "weight vector") has many entries that are zero.

(Part 5 ends here, at 01:37:36, after the sparse activation point. The next part starts at 01:38:44 with the four components of a DFNN, M page 15; nothing in this part covers the "dying ReLU" caveat at the foot of M page 13.)

---

## Part 6 of 7 (01:38:44 to 01:58:15)

This part goes back to the module PDF after the pen-and-paper worked example. The instructor runs through the four components of a DFNN, the data and mini-batch representation and the layer-wise computation (M pages 15 to 19), then counts the parameters of the 784, 256, 128, 10 network for handwritten digits and of the small network from the class example (M page 21). Next come the loss functions and the mini-batch SGD training algorithm, with a reminder of what the forward and backward passes do in plain terms (M pages 22 to 26), why the chain rule is needed (M pages 28 to 36), the derivatives of sigmoid, tanh and ReLU (M page 37), the cost of backpropagation and why it counts as dynamic programming (M page 38), making predictions for one example and for a batch (M pages 41 and 42), and depth against width (M pages 44 and 45). The part ends partway through the overfitting analogy.

### The four components, data and mini-batches (M pages 15 to 17)

[01:38:44] The instructor says the class already knows the four components (data, model, objective function and learning algorithm) and has met them many times. The input matrix was also seen in the previous class, along with how batch and mini-batch training work. Mini-batches are the common choice because there can be very many input instances, so a group of training instances is trained at one time. The batch size can be 32, 64 or 128, depending on how much GPU is available.

### Layer-wise computation (M pages 19 and 20)

[01:38:44] On M page 19 the instructor shows the layer-wise computation and says the class can follow this process from the slide or the one shown earlier on paper; both are fine.

[01:39:46] The class can follow the process explained earlier, since the module also has an example of computing backpropagation.

### Counting the parameters a network learns (M page 21)

[01:39:46] One thing to remember is how to compute the total number of parameters the network learns. Take a network with 784 inputs, 256 hidden nodes in the first hidden layer, 128 hidden nodes in the second hidden layer and 10 output neurons. Each of the 256 first-layer nodes has 784 incoming connections, so that layer has 784 x 256 weights, and the bias adds 256 more connections, one per node.

[01:40:47] So the parameters to learn are:

- layer 1: 784 x 256 + 256 = 200,960
- layer 2: 256 x 128 + 128 = 32,896
- layer 3: 128 x 10 + 10 = 1,290

The class has done this kind of count before. Summed together, the network has 235,146 parameters (the instructor says "2,35,146", in Indian digit grouping), all weights and biases, and that many updates are needed just to classify MNIST [heard: MNST] handwritten digits from 0 to 9. The input is a 784-value feature vector [heard: 7784], and each of the 10 output neurons uses softmax to predict which digit the image shows.

[01:41:51] The instructor goes back to the small network from the class example. Its parameter count is 3 x 4 + 4, plus 4 x 3 + 3, plus 3 x 1 + 1, that is 16 + 15 + 4 = 35 parameters. (From this count the network has 3 inputs, 4 units in the first hidden layer, 3 in the second and 1 output.)

[01:43:11] Back on the large network: 784 x 256 + 256, because the bias is connected to each of the 256 units; plus 128, because a bias is connected to each of the 128 units; plus 10, because each output neuron has its own bias. This is straightforward, because every unit in one layer connects to every unit in the next. So there are layer 1 parameters, layer 2 parameters and layer 3 parameters, with layer 3 the output layer, and their sum is the number to be learned. The general rule on M page 21 is

$$\text{Parameters}(\ell) = n_{\ell-1} \times n_\ell + n_\ell = n_\ell(n_{\ell-1} + 1), \qquad \text{Total} = \sum_{\ell=1}^{L} n_\ell (n_{\ell-1} + 1).$$

[Q] [01:43:50] A student asks whether all these parameters need to be learned on every pass.

[A] [01:43:53] Yes, exactly: on every pass this many parameters are updated. The instructor says this shows how powerful [heard: robust] the network is, and how many fine-grained features it learns, since so many weights and biases are updated in a single pass.

### Loss functions and the training algorithm (M pages 22 to 26)

[01:43:53] The only difference from the earlier examples is that those used mean squared error. The same process works with binary cross entropy loss and categorical cross entropy loss, the other loss functions already covered. The loss function changes with the task; the process stays the same. The class example used mean squared loss, but BCE and CCE can be used too. The numerical problems already shared with the class use categorical cross entropy

[01:44:57] or binary cross entropy as the loss. Those problems are uploaded on the Teams platform.

[01:44:57] On M page 24 is the weight update rule, already seen:

$$W^{(\ell)} \leftarrow W^{(\ell)} - \eta \frac{\partial J}{\partial W^{(\ell)}}, \qquad b^{(\ell)} \leftarrow b^{(\ell)} - \eta \frac{\partial J}{\partial b^{(\ell)}}.$$

M page 25 is the training algorithm, mini-batch SGD [heard: Minimap SGD], part 1, the forward pass. The instructor calls this a very complex way to write it, and gives a simple way to remember the forward pass: compute the output y, then find the loss with whichever loss function is in use. That is all the forward pass has been doing.

[01:45:59] The algorithm on the slide is the formal version; the instructor gave the informal one. Starting the class with this algorithm would have been overwhelming, which is why the instructor switched to pen and paper and showed with a very simple example how the forward pass works. Looking straight at the algorithm, one would not understand what happens in the forward pass; now the class does. In the forward pass the network computes y and then finds the error with the loss function. In the class example the loss was mean squared error, $\frac{1}{2}(y - t)^2$.

[01:47:01] The aim of the forward pass is to find the error. In the backward pass the weights and biases are adjusted to reduce the error [heard: data]. That is the summary. If the forward pass is done in batches, not all instances are used at once, only a part. With 1000 training examples and a batch size of 250, the computation is done for 250 training examples at a time.

[01:47:46] M page 26 is part 2: backpropagation and the update, the same thing, ending with the weight update, which is the objective.

### Why backpropagation needs the chain rule (M pages 28 to 36)

[01:48:05] $z^{(1)}$ is a function of $h^{(0)}$ and the weights [heard: West]. Each $h$ comes from the layer before it, and $h^{(L)}$ comes from the previous layer; this chain is what makes backpropagation possible. The chain rule is needed because there is no direct access to the first layer from the loss. The derivative has to be taken with respect to the previous layer, then with respect to the layer before that, and so on back through the network. The derivative of the loss with respect to the input cannot be computed directly, because there is no direct connection between output and input: there are many hidden layers in between. The instructor notes the chain rule was shown earlier. The forward pass algorithm and the loss functions are repeated on the following pages (M pages 29 to 31).

[01:49:10] Which loss to use: for regression, MSE, discussed in detail already; for binary classification, binary cross entropy; for multi-class classification, categorical cross entropy. Backpropagation is explained on the following pages (M pages 33 to 36), and the instructor says it was already explained in class.

### Activation function derivatives (M page 37)

[01:49:10] The class needs to remember these derivatives. For sigmoid,

$$\sigma'(z) = \sigma(z)\,(1 - \sigma(z)).$$

That is why the class example used out x (1 - out) when computing the gradient and multiplied it by the error: the example used the sigmoid activation, whose derivative is simple. If tanh [heard: ten-age] is used,

[01:50:11] the formula is

$$\tanh'(z) = 1 - \tanh^2(z).$$

With ReLU [heard: RAHUL, RAO] it is very simple: the derivative is 1 if z is positive and 0 if z is negative or zero, which needs even less computation. With sigmoid one still has to compute the sigmoid and then 1 minus the sigmoid. If a question paper gives the ReLU activation, the derivative is even easier: 1 for positive values, 0 for negative values and zero.

### Computational efficiency of backpropagation (M page 38)

[01:50:11] The cost of backpropagation is of the order of the forward and backward passes together:

[01:51:14] in the forward pass the loss is computed, and in the backward pass the weight updates are computed. The backward pass costs about the same as the forward pass, because it too involves calculations with only the neighbouring layer: the forward pass goes layer by layer and so does the backward pass. So the total is approximately twice the forward cost:

$$O(C_{\text{forward}} + C_{\text{backward}}) \approx 2 \times O(C_{\text{forward}}).$$

### Backpropagation as dynamic programming (M page 38)

[Instructor asks] [01:52:06] The slide says backpropagation is dynamic programming via the chain rule. The chain rule has been covered; why is backpropagation a dynamic programming approach? What happens in dynamic programming?

[01:52:06] No one answers, and the instructor explains with factorial. Factorial and the Fibonacci sequence are the most common examples of dynamic programming. To find factorial 4, one does not calculate 1 x 2 x 3 x 4 afresh: the value of factorial 3 is already in memory, and one multiplies it by 4. To compute factorial 100,

[01:53:08] there is no need to calculate 1 x 2 x 3 x ... x 100 every time: factorial 99 is already in memory, and one multiplies it by 100. That is the advantage of dynamic programming: the previous value is kept and used to compute the new one. Backpropagation does the same. Values already computed are used to compute new ones. With the chain rule, the derivative of the loss with respect to the weights is found by multiplying the derivatives of the intermediate layers, so earlier results are reused and nothing is computed again and again.

[01:54:08] Hence backpropagation is a dynamic programming algorithm.

### Making predictions (M page 41)

[01:54:08] In the end the output y should be approximately equal to the target output. That is the purpose of training any machine learning model, and neural networks are no exception. How the output is read depends on the task:

- Regression: the network predicts a continuous value.
- Binary classification: a threshold is used. All outputs are mapped between 0 and 1, and the threshold is 0.5. If the value is greater than 0.5, the prediction is class 1; if it is less than or equal to 0.5, it is the other class. (The instructor says "class 2"; M page 41 calls it class 0.)

[01:55:10]

- Multi-class classification: the prediction is the class with the highest probability, the arg max of the probabilities. With five classes, each class gets its own probability and the predicted class is the one with the highest. The class has seen this in previous classes.

### Batch prediction (M page 42)

[01:55:10] Prediction can also be done for a batch. Say there are 1000 training instances, one batch of 250 is being trained, and the test set is 20% of these 250, that is 50. The test examples

[01:56:12] are those 50, and the network predicts for all 50 at once. The previous class showed this in a demonstration, taking 20% of the whole training data as the test set. That is batch prediction.

### Depth and width (M pages 44 and 45)

[01:56:12] Depth is the number of hidden layers: as it increases, the network becomes deeper. Width is the number of nodes per layer [heard: per unit]: more nodes in a layer means a wider network.

[01:56:12] Depth gives a hierarchical feature representation. Suppose the input is the image of a dog.

[01:57:14] The first hidden layer may learn [heard: planning] very small details: the edges of the image, its corners, its colours. The next hidden layer may learn where the dog's tail is and where its eyes are. A third layer learns more intricate features: where exactly the dog's face is, where its body is. So the network learns more and more features as layers are added. Width determines the parallelism: how many basic pieces of information the network learns at one level.

[01:58:15] For example, the first layer learns about the corners and edges of the image. If the number of nodes in that layer is increased too far, the network will almost memorise the picture, so there is a risk of overfitting: it learns too many intricate [heard: integrated] details about a particular feature. The instructor recalls the overfitting analogy from the last class: if you teach your child everything in the book, the child memorises everything in the book and the notes, but if the question paper deviates a little, the child fails, because the child has not generalised, only memorised.

(Part 6 ends here, mid-sentence, inside the overfitting analogy.)

---

## Part 7 of 7 (01:56:12 to 02:19:22)

This last part finishes the module 5 deck. The instructor ends the batch prediction example (M page 42), then covers network depth and width and the features each layer learns (M pages 44 and 45), overfitting and underfitting with the teaching-a-child analogy, the cost of too many layers, the universal approximation theorem (M page 46), the problems of very deep networks (M page 47), the design decisions for a DFNN and the output layer (M pages 49 to 51), hidden layer activations (M page 52), regularization, initialization, hyperparameters and feature preprocessing (M pages 53 to 57), monitoring training and early stopping (M page 58), diagnosing training issues (M page 59), and the summary (M page 63). The class closes with what comes next.

### Batch prediction, continued (M page 42)

[01:56:12] Continuing the example from the end of part 6 (1000 training instances, one batch of 250, and a test set of 20% of that batch, so 50 examples), the instructor says the network predicts for those 50 examples at once. The previous class already showed this in the demonstration, where a portion of the data, 20%, was held out as the test set. Predicting for a whole set of examples in one pass is batch prediction.

### Depth and width of a network (M page 44)

[01:56:12] The depth of a network is the number of hidden layers: as the number of hidden layers increases, the network becomes deeper. The width is the number of nodes (units) in a layer: more nodes in a particular layer means a wider network.

### What depth gives: hierarchical features (M page 45)

[01:56:12] Depth gives a hierarchical feature representation. Suppose the input is the image of a dog. [01:57:14] In the first hidden layer the network may learn very small details: the edges of the image, the corners, the colour. In the next hidden layer it may learn where the tail of the dog is and where the eye is. In the third layer it gets to more intricate features: where exactly the face of the dog is located and where the body is. So the network learns more and more features as the number of layers increases.

[01:57:14] Width determines the parallelism: how many basic pieces of information the network learns at one level. [01:58:15] For example, the first layer learns the corners and edges of the images. If the number of nodes in that layer is increased a lot, the network will almost memorize the picture. That is why a wide layer carries a risk of overfitting: the network learns too many intricate details about a particular feature.

### Overfitting and underfitting: the teaching-a-child analogy

[01:58:15] The instructor repeats the analogy from the last class. If you teach your child everything in the book, the child memorizes everything in the book and the notes, but if the question paper deviates a bit, the child fails, because the child has not generalized and has only memorized what was taught. [01:59:17] That child is overfitted. Underfitting is teaching the child too little: the child also fails, because they are not acquainted with all the concepts. A balance is needed between learning too much and learning too little. If a layer learns too much, it holds all the intricate information, the model tends to memorize, and there is a risk of overfitting.

[01:59:17] Back on M page 45: low-level features, the edges and textures, are learnt in the lower hidden layers. Mid-level features, parts and shapes, are learnt in the middle hidden layers. High-level features, objects or concepts, [02:00:21] are learnt in the topmost layers. The slide's example for image classification: layer 1 detects edges and colours, layer 2 combines them into textures and simple shapes, layer 3 recognizes object parts, and layer 4 identifies the complete object.

### Too many layers: overfitting and computational cost

[02:00:21] For a very simple image, giving the network a lot of layers again brings a risk of overfitting: the model memorizes everything. So there is a trade-off in how many layers to add. If the data set is simple, there is no need for a very deep network, because it will overfit. There is also a bottleneck in the number of parameters: when the number of layers increases, the number of parameters the system has to learn through backpropagation [02:01:23] increases many fold (the class has already seen how to count the total number of parameters in a network). Needlessly increasing the number of layers, or the number of nodes in a layer, increases the computational requirements and the risk of overfitting. So the architecture should be chosen from the complexity of the data set, not by blindly picking a particular network. These are the design issues.

### The universal approximation theorem (M page 46)

[02:01:23] On the slide on the universal approximation theorem (credited on the slide to Cybenko, 1989, and Hornik et al., 1989), the instructor reads that depth enables efficient learning of hierarchical structure. The aim is to achieve better performance with fewer parameters. [02:02:26] We always look for a smaller network, with fewer parameters to learn, because it is computationally efficient, still achieves better performance, and generalizes better to new data. The instructor says this is what the approximation theorem tells us.

### Challenges with very deep networks (M page 47)

[02:02:26] The first challenge is the vanishing gradient, covered earlier. Exploding gradient is the opposite problem. The instructor explains that if the error direction is opposite, the gradient can grow too fast. The weights do not always decrease from one epoch to the next: after a particular iteration a weight may increase, and then go on decreasing again. Exploding gradient means the parameters move further and further away from the minimum.

[02:03:27] The degradation problem is related: the training error may increase with depth, because the network is not learning, owing to the vanishing gradient. The more hidden layers there are, the more the training error may go on increasing. The fix, residual connections, comes with ResNet [heard: resonate] and transfer learning, in later modules after the mid-semester.

### Key design decisions for a DFNN (M pages 49 and 50)

[02:03:27] The key decisions when designing a deep feedforward network: how many layers, how many hidden layers, how many units per hidden layer, which activation function, and the design of the output layer, including which activation to use there. [02:04:29] The output activation depends on whether the problem is regression or classification. Regression needs a continuous value, so the output is linear (identity) [heard: MAC]. Binary classification uses sigmoid. For multi-class classification the instructor says sigmoid, but M page 50 gives softmax, which is what was meant. The output activation must match the task.

### Regularization, briefly (M pages 49 and 53)

[02:04:29] Regularization, covered in more detail in the next class, prevents overfitting. There are several techniques to mitigate overfitting: regularization, dropout, early stopping. These will all be learnt in detail in the next class.

### General architecture guidelines (M page 51)

[02:05:31] The instructor skips most of this slide as already known, and names the common patterns: width decreasing from layer to layer, width staying the same, and the hourglass, where the network first becomes narrow and then wide again.

### Hidden layer activation functions (M page 52)

[02:05:31] The activation functions were covered earlier, with when to use and when to avoid each. ReLU is often the default choice because it is fast and has no vanishing gradient problem. It is fast because its derivative is very simple: 1 for positive inputs and 0 for negative or zero inputs, so the cost of computing the derivative is minimal. [02:06:35] That is also why it has no vanishing gradient problem.

[02:06:35] Leaky ReLU [heard: leaky they do, nicky] is used in deep networks because it fixes the dying ReLU problem. The instructor describes dying ReLU as the gradient not changing much. To fix it, some negative values are kept instead of only zero and positive values: leaky ReLU maps from minus infinity to plus infinity, allowing negative outputs.

[02:06:35] For small networks, tanh [heard: 10 H] is used; the instructor says it will not suffer from the vanishing gradient problem there (the slide lists very deep networks as where tanh should be avoided, because of vanishing gradients), and it gives a zero-centred activation. [02:07:38] Sigmoid is used mainly in the output layer rather than in hidden layers, for binary output. Softmax and sigmoid are used mainly in the output layer.

### Regularization techniques and parameter initialization (M pages 53 and 55)

[02:07:38] The regularization techniques on the slide are weight decay, dropout, early stopping and batch normalization, all for the next class. Initialization tricks are covered in more detail in modules 10 and 11. The main point: do not initialize all the weights to zero; that is bad practice. Use random initialization for the weights. Biases can be initialized to zero, but the weights should never all be zero; [02:08:39] use random initialization.

### Training hyperparameters (M page 56)

[02:08:39] Next is the choice of learning rate. Adaptive learning rate methods can be used; the instructor describes these as the learning rate changing for different layers, for example 0.001 for one layer and 0.01 for the next hidden layer. Batch size is chosen according to the computational resources available, such as the amount of GPU memory. The number of epochs must also be chosen: there is no need to continue training needlessly for 1000 epochs, because that brings a chance of overfitting. Use a definite number of epochs and monitor for overfitting, [02:09:40] checking continuously whether the model is learning too much, that is, memorizing.

### Feature preprocessing (M page 57)

[02:09:40] Feature scaling, covered before, uses normalization, standardization or min-max scaling, to bring all input values to the same scale. Missing values are handled by imputation, which the class probably learnt in machine learning: replace a missing value with the mean, median or mode, or with the previous value. Categorical values are encoded with one-hot [heard: one-horse] encoding, [02:10:44] or label encoding for the target classes.

### Monitoring training and early stopping (M page 58)

[02:10:44] If the validation loss increases over time, that is a sign of overfitting: the model is not generalizing well. On the training data the loss was stable and decreasing, but when the model was checked on held-out data, after a certain number of epochs the validation loss started increasing. The fix is early stopping [heard: RTDs topic]: stop training at the point where the error starts increasing again.

[02:11:45] For example, if training was planned for 200 epochs but after 100 epochs the validation loss starts to increase, stop at epoch 100, since up to then the loss was steadily decreasing. This can be done in code: if the error keeps increasing for three or four consecutive rounds, treat the model as overfitted, truncate training, and keep the model from the epoch up to which the error decreased steadily. That is early stopping.

[02:11:45] The training loss and validation loss are computed on different parts of the data. [02:12:47] With 100 instances in total, 80 examples are used for training and the remaining 20 for testing.

### Diagnosing training issues (M page 59)

[02:12:47] The instructor calls this slide theoretical and says it will come up again in the next class before starting convolutional neural networks. The symptoms and what they mean:

- Training loss decreasing but validation loss increasing: overfitting.
- Both losses very high: the model has not learned enough, so it is underfitting.
- Gradients not moving: vanishing gradient. [02:13:50] Gradients very, very high: exploding gradient.
- Loss oscillating: the learning rate is too large.
- Loss not decreasing: the learning rate is too small, so the parameters are not moving.
- Loss almost zero or infinite (the slide says NaN or Inf): numerical instability.

[02:13:50] The solutions: for numerical instability, decrease the learning rate [heard: running rate], check the gradients, and normalize the inputs. If the loss is not decreasing, increase the learning rate and verify the gradient computation. If the loss oscillates, switch from SGD to mini-batch, decrease eta (the learning rate) [heard: N], and use a learning rate schedule: the learning rate is high for the first epochs and becomes smaller as the epochs go on. [02:14:50] That is learning rate scheduling.

[02:14:50] For overfitting, add regularization, dropout and more data. For underfitting, the instructor says you need more data, or you need to train for longer because the model is not learning (the slide gives increasing capacity, wider or deeper, and training longer). For poor initialization or slow convergence, use proper initialization and normalize the features. If gradients tend to 0 (vanishing gradient), switch to a different activation such as ReLU, which solves the vanishing gradient problem. For exploding gradients, use gradient clipping and decrease the learning rate. Gradient clipping means setting a threshold on the gradient and not letting it grow past it. These make up the debugging checklist (M page 60).

### Summary of the module (M pages 61 and 63)

[02:15:55] The instructor skips the implementation best practices (M page 61). What was learnt today: non-linearity is essential for complex patterns, and a deep feedforward network gets it through stacked hidden layers with non-linear activations. There are four components: the data (the input data set), the model (the architecture chosen), the objective (the loss function, chosen by the problem: regression, binary or multi-class classification), and learning, done through backpropagation and SGD.

[02:15:55] The worked example used SGD [heard: Sgt] because it used only one training instance, a single input (x1, x2). [02:16:55] Taking a batch of the training data would have made it mini-batch gradient descent; taking the whole data set would have made it batch gradient descent. The class also covered backpropagation, the significance of depth and width, how to initialize the weights, and the use of normalization, meaning normalizing or scaling the inputs. Of the regularization techniques, early stopping was seen; others such as batch normalization come later in the course with convolutional neural networks. The default activation for hidden layers is ReLU, because it is fast, its derivative is simple, and it solves the vanishing gradient problem.

### Course notes

- [02:17:58] All the materials used in this lecture, with the numericals, are shared on the Teams platform.
- [02:17:58] The next class starts convolutional neural networks; lectures 7 and 8 cover CNNs. Students should go through the notes and recordings in between.
- [02:17:58] Students can raise problems with the teaching or the material by e-mail, on Teams, or in class.

[02:19:00] The class ends with thanks and goodbyes. This is the end of the transcript.
