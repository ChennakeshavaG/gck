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
